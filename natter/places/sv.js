PLACES.sv = `
@bakery
twist: The cheese rolls have sold out, so suggest a ham one.
want: Ask for a cheese roll and a loaf of bread./You want dark bread. Check it's fresh./Great. Ask them to slice it./You'd like something sweet. Ask what's nicest.
God morgon!=good morning/Vad får det lov att vara?=what would you like
*En ostfralla=a cheese roll/och=and/*ett bröd,=a loaf of bread/tack.=please | A cheese roll and a loaf of bread, please.
*Ljust=white/eller=or/mörkt?=dark | White bread or dark?
*Mörkt,=dark/tack.=please/Är det=is it/*färskt?=fresh | Dark, please. Is it fresh?
Det kommer=it comes/direkt=straight/från ugnen.=from the oven | It's straight from the oven.
Vad bra!=great/Kan du=can you/*skiva=slice/det?=it | Great! Can you slice it?
Något mer?=anything else
Ja,=yes/*något sött.=something sweet/Vad är=what is/*godast?=nicest | Yes, something sweet. What's nicest?
>Ett bröd,=a loaf of bread/tack.=please
>Mörkt,=dark/tack.=please | Dark, please.
>Kan du=can you/skiva=slice/det?=it | Can you slice it?
>Något sött.=something sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by the water
want: You haven't booked. Ask for a table for two./Outside, by the water if possible./No problem, you'll wait./Perfect. Ask for the menu.
God kväll!=good evening/Har ni=have you/*bokat?=booked | Good evening! Have you booked?
Nej.=no/Har ni=do you have/*ett bord=a table/*för två?=for two
Inne=inside/eller=or/ute?=outside
*Ute,=outside/gärna=preferably/*vid vattnet.=by the water | Outside, by the water if possible.
Om=in/tio minuter.=ten minutes/Är det=is that/okej?=OK | In ten minutes. Is that OK?
Inga problem,=no problem/*vi väntar.=we'll wait
Nu är=now is/bordet=the table/*klart.=ready/Kom med mig!=come with me | The table's ready now. Come with me!
Perfekt!=perfect/Kan vi få=can we have/*menyn?=the menu | Perfect! Can we have the menu?
>Ett bord=a table/för två,=for two/tack.=please | A table for two, please.
>Ute,=outside/tack.=please
>Inga problem.=no problem
>Menyn,=the menu/tack.=please

@order
goals: Order a starter/Ask about the fish/Order some wine
twist: The salmon has just run out, so offer the fried herring.
want: Order prawns on toast to start./Ask what fish they have today./Say you'll have that./Order a glass of white wine.
Har ni=have you/bestämt er?=decided | Have you decided?
*En toast skagen=prawns on toast/*till förrätt,=to start/tack.=please | Prawns on toast to start, please.
Och=and/*till varmrätt?=for the main course | And for the main course?
Vilken=which/*fisk=fish/har ni=do you have/*i dag?=today
Vi har=we have/grillad=grilled/*lax=salmon/med=with/potatis.=potatoes | We have grilled salmon with potatoes.
Vad gott!=lovely/Jag tar=I'll have/den.=that
Och=and/att dricka?=to drink
Ett glas=a glass of/*vitt=white/*vin,=wine/tack.=please | A glass of white wine, please.
>En toast skagen,=prawns on toast/tack.=please | Prawns on toast, please.
>Har ni=do you have/fisk?=fish
>Jag tar=I'll have/den.=that
>Vitt=white/vin,=wine/tack.=please | White wine, please.

@menu
want: Ask what kind of dish this is./Ask if it has nuts in it./You don't eat meat. Ask what they recommend./Say that sounds good and you'll try it.
Har ni=do you have/några frågor=any questions/om menyn?=about the menu
Ja.=yes/Vad är=what is/det här=this/för=kind of/*rätt?=dish | Yes. What kind of dish is this?
Det är=it's/raggmunk=potato pancake/med=with/*fläsk=pork/och=and/*lingon.=lingonberries | It's potato pancake with pork and lingonberries.
Är det=are there/*nötter=nuts/i den?=in it | Are there nuts in it?
Nej,=no/bara=just/*potatis,=potatoes/mjöl=flour/och=and/ägg.=eggs | No, just potatoes, flour and eggs.
Jag äter inte=I don't eat/*kött.=meat/Vad=what/*rekommenderar du?=do you recommend
Svamppajen.=the mushroom pie/Det är=it's/vår=our/specialitet.=speciality | The mushroom pie. It's our speciality.
Det låter=that sounds/gott.=good/*Jag provar=I'll try/den.=it | That sounds good. I'll try it.
>Vad är=what is/det här?=this
>Är det=are there/nötter=nuts/i den?=in it | Are there nuts in it?
>Jag äter inte=I don't eat/kött.=meat
>Jag provar=I'll try/den.=it | I'll try it.

@bar
want: Order two beers./One small, one large./No food, just a glass of water with ice./Now. Then say cheers.
Hej!=hi/Vad vill ni=what do you want/dricka?=to drink | Hi! What would you like to drink?
*Två öl,=two beers/tack.=please
Stor=large/eller=or/liten?=small | Large or small?
*En liten=a small one/och=and/*en stor.=a large one
Något=anything/att äta?=to eat | Anything to eat?
Nej tack,=no thanks/bara=just/*ett glas=a glass of/vatten=water/med=with/*is.=ice | No thanks, just a glass of water with ice.
Vill ni=do you want/betala=to pay/nu=now/eller=or/*senare?=later | Do you want to pay now or later?
*Nu,=now/tack.=please/*Skål!=cheers | Now, please. Cheers!
>Två öl.=two beers
>En liten,=a small one/tack.=please | A small one, please.
>Nej tack.=no thanks | No, thanks.
>Nu,=now/tack.=please | Now, please.

@souvlaki
title: Get a hot dog
can: order a hot dog your way
role: a fast-talking hot dog seller with a queue
twist: The grilled sausages need five more minutes, so offer boiled ones straight away.
want: Two hot dogs./No onion, but lots of mustard./Yes, and a bit more salt./To take away. Ask what it comes to.
Hej!=hi/Vad får det vara?=what would you like | Hi! What would you like?
Två=two/*korvar=sausages/*med bröd,=in a bun/tack.=please | Two hot dogs, please.
Med=with/allt=everything/på?=on
*Utan=without/*lök,=onion/men med=but with/mycket=lots of/*senap.=mustard | No onion, but with lots of mustard.
Vill du ha=do you want/*pommes=chips/till?=with it | Do you want chips with it?
Ja,=yes/och=and/lite extra=a bit more/*salt.=salt
Äta här=eat here/eller=or/ta med?=take away | Eat here or take away?
Ta med.=take away/*Vad blir det?=what does it come to | Take away. What does it come to?
>Två=two/med bröd,=in a bun/tack.=please | Two in a bun, please.
>Utan=without/lök.=onion
>Ja,=yes/tack.=please
>Ta med,=take away/tack.=please | Take away, please.

@bill
want: Yes, it was really tasty./No dessert. Ask for the bill./Together. But something isn't right./No worries. You'll pay by card.
Smakade det=did it taste/bra?=good | Did you enjoy your meal?
Ja,=yes/det var=it was/*jättegott.=really tasty | Yes, it was really tasty.
Vad roligt!=I'm glad/Vill ni ha=would you like/kaffe=coffee/eller=or/efterrätt?=dessert | I'm glad! Would you like coffee or dessert?
Nej tack.=no thanks/Kan vi få=can we have/*notan?=the bill | No thanks. Can we have the bill?
Tillsammans=together/eller=or/*var för sig?=separately
*Tillsammans.=together/Men=but/det här=this/*stämmer inte.=isn't right | Together. But this isn't right.
Oj,=oh/förlåt!=sorry/Jag ordnar=I'll sort out/det.=it | Oh, sorry! I'll sort it out.
*Ingen fara.=no worries/*Jag betalar=I'll pay/*med kort.=by card | No worries. I'll pay by card.
>Jättegott!=really tasty | Really tasty!
>Notan,=the bill/tack.=please
>Tillsammans,=together/tack.=please | Together, please.
>Ingen fara.=no worries | No worries.

@book
role: the owner of a noisy restaurant called The Seagull, on the phone
twist: Seven o'clock is full, so offer half past seven.
want: Say you want to book a table./Four people, tomorrow evening./At seven. Ask if that's possible./Give your name and say thank you.
Restaurang=restaurant/Fiskmåsen,=The Seagull/hej!=hello | The Seagull restaurant, hello!
Hej!=hello/Jag skulle vilja=I'd like/*boka=to book/ett bord.=a table | Hello! I'd like to book a table.
För=for/hur många=how many/*personer?=people
*Fyra.=four/*I morgon=tomorrow/*kväll.=evening
Vilken tid?=what time
*Klockan sju.=at seven/*Går det?=is that possible | At seven. Is that possible?
Absolut.=certainly/Och=and/*namnet?=the name | Certainly. And the name?
Jag heter=my name is/{n}.={n}/Tack så mycket!=thanks very much | My name is {n}. Thanks very much!
>Ett bord,=a table/tack.=please
>Fyra.=four
>Klockan sju.=at seven | At seven.
>{n}.={n} | {n}.

@bus
want: Ask where the stop for the centre is./Ask how often the bus comes./Ask where to buy a ticket./Ask which stop to get off at.
Hej,=hello/letar du efter=are you looking for/något?=something
Ja,=yes/var är=where is/*hållplatsen=the stop/mot=towards/*centrum?=the centre
*Mittemot,=opposite/bredvid=next to/kiosken.=the kiosk
*Hur ofta=how often/går=goes/bussen?=the bus | How often does the bus come?
Var=every/tjugonde=twentieth/minut.=minute | Every twenty minutes.
Och=and/var=where/*köper jag=do I buy/*biljett?=a ticket
*I appen,=in the app/eller=or/på bussen.=on the bus | In the app, or on the bus.
Tack.=thank you/Vid=at/vilken=which/hållplats=stop/ska jag=should I/*gå av?=get off | Thank you. Which stop should I get off at?
>Var är=where is/hållplatsen?=the stop
>Hur ofta?=how often
>Var=where/köper jag=do I buy/biljett?=a ticket
>Vilken=which/hållplats?=stop

@taxi
want: To the harbour. Ask how much it is./OK. You're in a bit of a hurry./Your boat leaves at ten./Here is fine. Ask for a receipt.
Hej!=hi/Vart=where to/ska vi=shall we/åka?=go | Hi! Where are we going?
Till=to/*hamnen,=the harbour/tack.=please/Vad kostar=what costs/det?=it | To the harbour, please. How much is it?
*Ungefär=about/tvåhundra=two hundred/kronor.=kronor | About two hundred kronor.
Okej.=OK/Jag har=I'm/lite=a bit/*bråttom.=in a hurry
Det är=there is/mycket=a lot of/*trafik=traffic/i dag.=today
*Båten=the boat/*går=leaves/klockan tio.=at ten
Det hinner vi.=we'll make it/Var=where/ska jag=shall I/stanna?=stop
Här=here/*blir bra.=is fine/Kan jag få=can I have/*kvitto?=a receipt | Here is fine. Can I have a receipt?
>Till=to/hamnen,=the harbour/tack.=please | To the harbour, please.
>Okej.=OK
>Jag har=I'm/bråttom.=in a hurry
>Här,=here/tack.=please

@ferry
role: a brisk ticket seller at the ferry terminal
want: Two tickets for Gotland. Ask when the boat leaves./At eleven. Ask how long it takes./No car, you're on foot. Ask where to board./Good. Now ask about the trip home.
Hej,=hi/vart=where to/ska ni=are you going/åka?=to travel | Hi, where are you going?
Två=two/*biljetter=tickets/till Gotland.=to Gotland/*När=when/går=leaves/båten?=the boat | Two tickets for Gotland. When does the boat leave?
Klockan åtta=at eight/eller=or/klockan elva.=at eleven
Klockan elva.=at eleven/*Hur lång tid=how long/tar det?=does it take
Tre=three/timmar.=hours/Har ni=do you have/*bil?=a car | Three hours. Do you have a car?
Nej,=no/vi är=we're/*gående.=on foot/Var=where/går vi=do we go/*ombord?=on board | No, we're on foot. Where do we board?
Vid=at/kaj åtta.=quay eight/Var där=be there/*i god tid.=in good time | At quay eight. Be there in good time.
Bra.=good/Och=and/*hemresan?=the trip home | Good. And the trip home?
>Två=two/biljetter,=tickets/tack.=please
>Klockan elva.=at eleven
>Nej,=no/vi är=we're/gående.=on foot | No, we're on foot.
>Och=and/hemresan?=the trip home | And the trip home?

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask if it takes petrol or diesel.
Hej!=hi/Har du=have you/bokat?=booked | Hi! Have you booked?
Ja,=yes/en liten=a small/bil=car/i=for/*tre dagar.=three days
Kan jag få se=can I see/ditt=your/*körkort?=driving licence | Can I see your driving licence?
*Varsågod.=here you are/Ingår=is included/*försäkringen?=the insurance
Ja,=yes/allt=everything/ingår.=is included
Det finns=there's/*en repa=a scratch/här.=here/Jag tar=I'm taking/*en bild.=a photo | There's a scratch here. I'm taking a photo.
Inga problem.=no problem/Lämna tillbaka=bring back/den=it/med=with/*full tank.=a full tank | No problem. Bring it back with a full tank.
Okej.=OK/Ska den ha=does it take/*bensin=petrol/eller=or/diesel?=diesel | OK. Does it take petrol or diesel?
>En liten=a small/bil,=car/tack.=please | A small car, please.
>Varsågod.=here you are
>Det finns=there's/en repa=a scratch/här.=here | There's a scratch here.
>Bensin=petrol/eller=or/diesel?=diesel | Petrol or diesel?

@petrol
title: Stop at a petrol station
can: get what you need at a petrol station
role: a cheerful cashier at a petrol station where drivers fill up themselves
goals: Say which pump you used/Ask about air for the tyres/Ask for the toilet
twist: The toilet is being cleaned, so they'll have to wait five minutes.
want: Yes, pump four./No coffee, but you need air in your tyres./Say thanks. Ask if there's a toilet./Good. Ask if you pay here.
Hej!=hi/Har du=have you/*tankat?=filled up | Hi! Have you filled up?
Ja,=yes/*pump fyra.=pump four | Yes, pump four.
Vill du ha=would you like/en kaffe=a coffee/också?=too | Would you like a coffee too?
Nej tack,=no thanks/men=but/jag behöver=I need/*luft=air/*i däcken.=in the tyres | No thanks, but I need air in the tyres.
Luft=air/finns=there is/utanför,=outside/*till höger.=on the right | There's air outside, on the right.
Tack.=thank you/Har ni=do you have/*toalett?=a toilet
Ja,=yes/här inne,=in here/bredvid=next to/*kassan.=the till | Yes, in here, next to the till.
Bra.=good/*Betalar jag=do I pay/här?=here | Good. Do I pay here?
>Pump fyra.=pump four | Pump four.
>Nej tack.=no thanks
>Har ni=do you have/toalett?=a toilet
>Betalar jag=do I pay/här?=here | Do I pay here?

@checkin
want: Yes, a room for two nights./Here you are. Ask if the room has a view./Ask if there's a lift./Ask when breakfast is.
Välkommen!=welcome/Har du=have you/bokat?=booked | Welcome! Have you booked?
Ja,=yes/*ett rum=a room/i=for/två=two/*nätter.=nights
Kan jag få se=can I see/ditt=your/*pass?=passport | Can I see your passport?
Varsågod.=here you are/Har=has/rummet=the room/*utsikt?=a view | Here you are. Does the room have a view?
Ja,=yes/mot havet.=of the sea/Det ligger=it is/på tredje=on the third/*våningen.=floor
Finns det=is there/*hiss?=a lift
Självklart.=of course/Här är=here is/*nyckeln.=the key
Tack.=thank you/När=when/är det=is/*frukost?=breakfast | Thank you. When is breakfast?
>Ett rum,=a room/tack.=please
>Varsågod.=here you are
>Finns det=is there/hiss?=a lift
>När=when/är det=is/frukost?=breakfast | When is breakfast?

@ask
want: Ask for two more towels./Ask for the wifi password./Say thanks. The pillow is too hard./Say thank you warmly. Ask when the pool closes.
God morgon!=good morning/Behöver du=do you need/något?=something
Ja,=yes/två=two/*handdukar=towels/till,=more/tack.=please | Yes, two more towels, please.
Självklart.=certainly/Något mer?=anything else
Ja,=yes/vad är=what is/*lösenordet=the password/till=for/wifit?=the wifi | Yes, what's the wifi password?
Det står=it's written/på=on/*dörren.=the door | It's written on the door.
Tack.=thanks/Och=and/*kudden=the pillow/är=is/för=too/*hård.=hard | Thanks. And the pillow is too hard.
Jag hämtar=I'll get/en=a/*mjukare.=softer one | I'll get a softer one.
Tack så mycket!=thank you very much/När=when/*stänger=closes/*poolen?=the pool | Thank you very much! When does the pool close?
>Två=two/handdukar,=towels/tack.=please
>Vad är=what is/lösenordet?=the password
>Kudden=the pillow/är=is/hård.=hard
>När=when/stänger=closes/poolen?=the pool | When does the pool close?

@aircon
twist: The engineer can't come until tomorrow, so offer an extra duvet.
want: The heating isn't working./Room 203. It's freezing./Say thanks. The tap's dripping too./Yes, somewhere quieter if possible.
Receptionen,=reception/hej!=hello
Hej!=hello/*Värmen=the heating/*fungerar inte.=isn't working | Hello! The heating isn't working.
Vilket=which/rum=room/har du?=do you have | Which room do you have?
*Tvåhundratre.=203/Det är=it's/*jättekallt.=freezing | 203. It's freezing.
Oj,=oh/förlåt!=sorry/Jag skickar=I'm sending/någon=someone/direkt.=right away | Oh, sorry! I'm sending someone right away.
Tack.=thank you/*Kranen=the tap/droppar=is dripping/också.=too
Vill du=do you want/*byta=to change/rum?=rooms
Ja,=yes/gärna=preferably/ett=a/*tystare=quieter/rum,=room/*om det går.=if possible | Yes, a quieter room, if possible.
>Värmen=the heating/fungerar inte.=isn't working | The heating isn't working.
>Tvåhundratre.=203 | 203.
>Tack så mycket.=thank you very much
>Ja,=yes/om det går.=if possible

@kiosk
want: A bottle of water and some chewing gum./Yes please. Ask for a phone charger./It's a bit expensive. Ask for something cheaper./OK, you'll take it. You don't have any cash.
Hej!=hi/Vad får det lov att vara?=what can I get you | Hi! What can I get you?
*En flaska=a bottle of/vatten=water/och=and/*tuggummi,=chewing gum/tack.=please | A bottle of water and some chewing gum, please.
Vill du ha=do you want/*kallt=cold/vatten?=water | Do you want cold water?
Ja,=yes/tack.=please/Har ni=do you have/*en laddare=a charger/*till mobilen?=for a phone | Yes, please. Do you have a phone charger?
Jag har=I have/den här.=this one/Hundra=a hundred/kronor.=kronor | I've got this one. A hundred kronor.
Det är=it's/lite=a bit/*dyrt.=expensive/Har ni=do you have/något=something/*billigare?=cheaper
Nej,=no/men=but/den här=this one/är=is/bra.=good
Okej,=OK/jag tar=I'll take/den.=it/Jag har=I have/inga=no/*kontanter.=cash | OK, I'll take it. I don't have any cash.
>Vatten,=water/tack.=please | Water, please.
>Ja,=yes/kallt.=cold
>Det är=it's/dyrt.=expensive
>Jag tar=I'll take/den.=it

@supermarket
twist: The Västerbotten cheese is on offer if they buy half a kilo.
want: Ask where the eggs are./Ask for lactose-free milk./That's a shame. You'd like some Västerbotten cheese too./Two hundred grams.
Hej,=hello/kan jag=can I/hjälpa=help/dig?=you | Hello, can I help you?
Ja,=yes/var är=where are/*äggen?=the eggs | Yes, where are the eggs?
*Längst in,=right at the back/bredvid=next to/*ostarna.=the cheeses | Right at the back, next to the cheeses.
Har ni=do you have/*laktosfri=lactose-free/mjölk?=milk
Den är=it is/*slut.=sold out/Vi får=we get/mer=more/i morgon.=tomorrow | It's sold out. We're getting more tomorrow.
*Vad synd.=that's a shame/Jag vill gärna ha=I'd like/lite=some/västerbottensost=Västerbotten cheese/också.=too | That's a shame. I'd like some Västerbotten cheese too.
*Hur mycket=how much/vill du ha?=do you want
*Två hekto,=200 grams/tack.=please
>Äggen?=the eggs
>Har ni=do you have/mjölk?=milk
>Vad synd.=that's a shame
>Två hekto.=200 grams

@clothes
want: A shirt. Ask if they have this one in blue./Medium. Ask to try it on./It's too tight. Ask for a bigger one./Say you'll take it.
Hej!=hello/Letar du efter=are you looking for/något?=something
Ja,=yes/*en skjorta.=a shirt/Har ni=do you have/den här=this one/*i blått?=in blue | Yes, a shirt. Do you have this one in blue?
Vilken=what/*storlek=size/har du?=do you have | What size are you?
Medium.=medium/Kan jag=can I/*prova=try on/den?=it
Självklart.=certainly/*Provrummen=the fitting rooms/är=are/till vänster.=on the left | Certainly. The fitting rooms are on the left.
Den är=it's/för=too/*trång.=tight/Har ni=do you have/*en större?=a bigger one | It's too tight. Do you have a bigger one?
Varsågod.=here you are/Den passar=it suits/dig=you/jättebra!=really well | Here you are. It really suits you!
Tack!=thank you/*Jag tar=I'll take/den.=it
>En skjorta.=a shirt
>Medium.=medium
>Den är=it's/för=too/trång.=tight | It's too tight.
>Jag tar=I'll take/den.=it

@family
role: a curious neighbour who has invited you to sit down
Har du=do you have/en stor=a big/*familj?=family
Jag har=I have/*en bror=a brother/och=and/*en syster.=a sister
Har du=do you have/*barn?=children
Ja,=yes/två,=two/*en pojke=a boy/och=and/*en flicka.=a girl | Yes, two, a boy and a girl.
Vad roligt!=how lovely/*Hur gamla=how old/är de?=are they
Fem=five/och=and/åtta.=eight/Har du=do you have/barn?=children
Nej,=no/men=but/jag har=I have/många=lots of/syskonbarn.=nieces and nephews
Bor de=do they live/*i närheten?=nearby
>En bror.=a brother
>Ja,=yes/två.=two
>Fem=five/och=and/åtta.=eight
>Bor de=do they live/i närheten?=nearby

@work
role: a friendly guest at a party
want: You work at a school./Yes, but it makes you tired. Ask what they do./That's hard! Ask when they're off./You're off at the weekend.
Vad=what/jobbar du med?=do you work with | What do you do for work?
*Jag jobbar=I work/*på en skola.=at a school | I work at a school.
Trivs du?=do you like it there | Do you like it there?
Ja,=yes/men=but/jag blir=I get/*trött.=tired/Vad=what/gör du?=do you do | Yes, but I get tired. What do you do?
Jag är=I'm/*kock.=a chef/Jag jobbar=I work/varje=every/kväll.=evening | I'm a chef. I work every evening.
*Vad jobbigt!=that's hard/När=when/är du=are you/*ledig?=off work | That's hard! When are you off?
Bara=only/*på måndagar.=on Mondays
Jag är=I'm/ledig=off work/*på helgen.=at the weekend | I'm off at the weekend.
>På en skola.=at a school | At a school.
>Ja,=yes/jag trivs.=I like it there | Yes, I like it there.
>Vad jobbigt!=that's hard
>På helgen.=at the weekend | At the weekend.

@weather
role: a sunburnt local on a bench
want: Yes, really! It's raining in London./You like the sun, but you burn easily./They're right. Ask if it's windy in the evening./Nice. You'll go for a walk later.
Vad=how/*varmt=hot/det är=it is/i dag!=today
Ja,=yes/verkligen!=really/*Det regnar=it's raining/i London.=in London | Yes, really! It's raining in London.
Här=here/har vi haft=we've had/sol=sun/hela veckan.=all week | We've had sun here all week.
*Jag gillar=I like/*solen,=the sun/men=but/jag bränner mig=I burn/lätt.=easily | I like the sun, but I burn easily.
Du behöver=you need/*en keps=a cap/och=and/solkräm.=sun cream | You need a cap and sun cream.
*Du har rätt.=you're right/*Blåser det=is it windy/på kvällen?=in the evening
Lite.=a bit/Det blir=it gets/svalare.=cooler | A bit. It gets cooler.
Skönt.=nice/Jag ska ta=I'm going for/*en promenad=a walk/senare.=later | Nice. I'm going for a walk later.
>Jättevarmt!=very hot
>Jag gillar=I like/solen.=the sun
>Du har rätt.=you're right
>Jag ska ta=I'm going for/en promenad.=a walk

@plans
role: a new friend with a busy week
want: Nothing special. Suggest a swim./Perfect. Ask where you'll meet./Ask if they can do a bit later./Great. See you tomorrow.
Vad=what/gör du=are you doing/i morgon?=tomorrow
*Inget särskilt.=nothing special/Ska vi=shall we/*gå och bada?=go for a swim | Nothing special. Shall we go for a swim?
Jag jobbar=I'm working/på förmiddagen.=in the morning/*På eftermiddagen?=in the afternoon | I'm working in the morning. In the afternoon?
Perfekt.=perfect/Var=where/*ska vi ses?=shall we meet
På=in/*torget,=the square/klockan fem.=at five
Kan du=can you/*lite senare?=slightly later | Can you do a bit later?
*Klockan sex,=at six/då?=then | At six, then?
Toppen!=great/*Vi ses=see you/i morgon.=tomorrow
>Inget särskilt.=nothing special | Nothing special.
>Var=where/ska vi ses?=shall we meet
>Lite senare?=a bit later
>Toppen,=great/vi ses!=see you | Great, see you!

@beach
title: Hire a kayak
can: hire a kayak at the beach
role: a barefoot lifeguard who runs the kayak hut and knows everyone
goals: Hire two kayaks/Ask for life jackets/Ask about the water
twist: The wind has picked up, so tell them to stay close to the shore.
want: Yes, two. Ask how much it is./Good. You'd like life jackets too./Yes, you can. Ask if the water's warm./Say thanks. Ask where the showers are.
Hej!=hi/Vill ni=do you want/*hyra=to hire/*en kajak?=a kayak | Hi! Do you want to hire a kayak?
Ja,=yes/två,=two/tack.=please/Vad kostar=what costs/det?=it | Yes, two, please. How much is it?
Hundra=a hundred/kronor=kronor/*i timmen.=per hour | A hundred kronor an hour.
Bra.=good/Vi vill gärna ha=we'd like/*flytvästar=life jackets/också.=too | Good. We'd like life jackets too.
De ingår.=they're included/Kan ni=can you/*simma?=swim | They're included. Can you swim?
Ja.=yes/Är=is/*vattnet=the water/varmt?=warm | Yes. Is the water warm?
Nej,=no/arton=eighteen/grader!=degrees/Se upp för=watch out for/*maneter.=jellyfish | No, eighteen degrees! Watch out for jellyfish.
Tack.=thank you/Var är=where are/*duscharna?=the showers
>Två,=two/tack.=please
>Flytvästar=life jackets/också,=too/tack.=please | Life jackets too, please.
>Ja,=yes/lite.=a bit | Yes, a bit.
>Var är=where are/duscharna?=the showers

@invite
role: a generous neighbour who loves feeding people
twist: Your mother-in-law is coming and she talks very fast.
Vill du komma=would you like to come/på=for/*middag=dinner/*på lördag?=on Saturday | Would you like to come for dinner on Saturday?
Ja,=yes/*gärna!=I'd love to/Vad=what/*ska jag ta med?=shall I bring | Yes, I'd love to! What shall I bring?
Ingenting,=nothing/bara=just/dig själv!=yourself | Nothing, just yourself!
Jag tar med=I'll bring/*en efterrätt.=a dessert/*Vilken tid?=what time
Klockan sju.=at seven/Äter du=do you eat/allt?=everything | At seven. Do you eat everything?
Jag äter inte=I don't eat/kött,=meat/men=but/allt annat=everything else/går bra.=is fine
Inga problem.=no problem/Vet du=do you know/var=where/vi bor?=we live
Nej.=no/Kan du=can you/*skicka=send/*adressen?=the address | No. Can you send me the address?
>Ja,=yes/gärna!=I'd love to | Yes, I'd love to!
>Vilken tid?=what time
>Jag äter inte=I don't eat/kött.=meat
>Vad är=what is/adressen?=the address

@guest
role: a host who won't let anyone leave hungry
goals: Give some flowers/Say something nice/Turn down more food politely
want: Say thanks. You've brought flowers for them./What a lovely home. Offer to help./A bit. It smells good./You're full. Thank them for the meal.
Välkommen!=welcome/Kom in!=come in | Welcome! Come in!
Tack!=thank you/*Blommorna=the flowers/är=are/*till dig.=for you | Thank you! The flowers are for you.
Vad snällt!=how kind/Ta av dig=take off/*skorna=your shoes/och=and/sitt ner.=sit down | How kind! Take off your shoes and sit down.
*Vad fint ni har det!=what a lovely home/Kan jag=can I/*hjälpa till?=help out | What a lovely home! Can I help?
Nej då.=no, no/Är du=are you/*hungrig?=hungry
Ja,=yes/lite.=a bit/Det luktar=it smells/gott!=good | Yes, a bit. It smells good!
Ta=have/lite mer!=a bit more | Have a bit more!
Jag är=I'm/*mätt.=full/*Tack för maten!=thanks for the meal | I'm full. Thanks for the meal!
>Tack!=thank you | Thank you!
>Vad fint ni har det!=what a lovely home | What a lovely home!
>Ja,=yes/lite.=a bit | Yes, a bit.
>Nej tack,=no thanks/jag är=I'm/mätt.=full | No thanks, I'm full.

@nameday
title: Go to a birthday party
can: wish someone a happy birthday
role: a delighted host whose birthday it is
goals: Wish them well/Give them a present/Talk about birthdays
twist: Everyone is about to sing, so insist they join in.
want: Say happy birthday. You have a present./Yes, a little wine. Ask how many are coming./What fun! Ask how old they're turning./In May. You're having a party.
Kom in!=come in/*Jag fyller år=it's my birthday/i dag.=today | Come in! It's my birthday today.
*Grattis på födelsedagen!=happy birthday/Jag har=I have/*en present.=a present | Happy birthday! I have a present.
Tack!=thank you/Vill du ha=would you like/något=something/att dricka?=to drink | Thank you! Would you like something to drink?
Ja,=yes/*lite vin.=some wine/Hur många=how many/*kommer?=are coming
Hela=the whole/gatan!=street | The whole street!
*Vad kul!=what fun/Hur gammal=how old/blir du?=are you turning | What fun! How old are you turning?
Fyrtio.=forty/När=when/fyller du år?=is your birthday | Forty. When's your birthday?
*I maj.=in May/Jag ska ha=I'm having/*fest!=a party | In May. I'm having a party!
>Grattis!=congratulations | Congratulations!
>Lite vin,=some wine/tack.=please | A little wine, please.
>Vad kul!=what fun | What fun!
>I maj.=in May

@late
role: a friend waiting at a restaurant, on the phone
want: Sorry, you'll be late. You missed the bus./In half an hour. You're taking a taxi./Yes, a beer. Tell them not to wait./You'll be there soon.
Hej,=hi/var är=where are/du?=you
Förlåt,=sorry/*jag blir sen.=I'll be late/*Jag missade=I missed/bussen.=the bus
När=when/kommer du?=are you coming | When will you get here?
Om=in/*en halvtimme.=half an hour/Jag tar=I'm taking/en taxi.=a taxi | In half an hour. I'm taking a taxi.
Ska jag=shall I/*beställa=order/något=something/*åt dig?=for you
Ja,=yes/en öl.=a beer/*Vänta inte=don't wait/på mig.=for me
Okej,=OK/*ingen stress.=no rush | OK, no rush.
Jag är=I'll be/*snart=soon/där!=there
>Jag blir sen.=I'll be late
>Om=in/en halvtimme.=half an hour | In half an hour.
>En öl,=a beer/tack.=please | A beer, please.
>Jag är=I'll be/snart=soon/där!=there | I'll be there soon!

@lost
want: You've lost your bag./On the train, an hour ago./Your wallet and your phone./It's small and black. Ask them to ring if they find it.
Hej.=hello/Vad=what/har hänt?=has happened | Hello. What's happened?
Jag har=I have/*tappat bort=lost/min=my/*väska.=bag | I've lost my bag.
Var=where/hade du=did you have/den=it/*senast?=last
På=on/*tåget,=the train/för en timme sedan.=an hour ago
Vad=what/hade du=did you have/i den?=in it | What did you have in it?
Min=my/*plånbok=wallet/och=and/min=my/mobil.=phone
*Vilken färg=what colour/har den?=does it have
Den är=it's/liten=small/och=and/*svart.=black/Kan ni=can you/*ringa=ring/om ni hittar=if you find/den?=it | It's small and black. Can you ring if you find it?
>Jag har=I have/tappat bort=lost/min=my/väska.=bag | I've lost my bag.
>På=on/tåget.=the train
>Min=my/plånbok.=wallet
>Svart.=black

@doctor
role: a calm doctor at a small health centre
want: Your stomach has hurt since yesterday./Yes, once. And you feel dizzy./No, but you're allergic to penicillin./Ask if you need to come back.
Kom in.=come in/Hur=how/mår du?=are you feeling | Come in. How are you feeling?
Jag har haft=I've had/ont=pain/*i magen=in my stomach/sedan=since/i går.=yesterday | I've had stomach ache since yesterday.
Har du=have you/kräkts?=been sick
Ja,=yes/*en gång.=once/Och=and/jag är=I'm/*yr.=dizzy | Yes, once. And I'm dizzy.
Tar du=do you take/några=any/*mediciner?=medicines
Nej,=no/men=but/jag är=I'm/allergisk=allergic/*mot penicillin.=to penicillin
*Vila=rest/och=and/drick=drink/mycket=plenty of/vatten.=water | Rest and drink plenty of water.
*Behöver jag=do I need to/*komma tillbaka?=come back | Do I need to come back?
>Jag har=I have/ont=pain/i magen.=in my stomach
>Ja,=yes/en gång.=once | Yes, once.
>Nej,=no/inga.=none | No, none.
>Tack=thank you/för hjälpen.=for your help | Thank you for your help.

@breakdown
twist: Your van is on the other side of town, so ask if they're somewhere safe.
want: Your car won't start./On the road to the beach./You don't know. You can hear a strange noise./Say thanks. You'll wait here.
Vägassistans,=breakdown service/hej!=hello
Hej!=hello/Min=my/bil=car/*startar inte.=won't start | Hello! My car won't start.
Var är=where are/du?=you
På=on/*vägen=the road/till=to/*stranden.=the beach
Är det=is it/*batteriet?=the battery
*Jag vet inte.=I don't know/Jag hör=I can hear/ett=a/*konstigt=strange/*ljud.=noise | I don't know. I can hear a strange noise.
Vi är där=we'll be there/om=in/en halvtimme.=half an hour
Tack.=thank you/*Jag väntar=I'll wait/här.=here | Thank you. I'll wait here.
>Jag behöver=I need/hjälp.=help
>Nära=near/stranden.=the beach
>Jag vet inte.=I don't know
>Jag väntar=I'll wait/här.=here
`;
